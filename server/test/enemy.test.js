import assert from 'node:assert/strict';
import { describe, it, beforeEach } from 'node:test';
import Enemy from '../enemy.js';
import WavesManager from '../wavesManager.js';
import Game from '../game.js';
import Player from '../player.js';

describe('Enemy', () => {
    describe('applyTypes', () => {
        let enemy;

        beforeEach(() => {
            enemy = new Enemy();
        });

        it('should set properties correctly for type "red"', () => {
            enemy.type = 'red';
            enemy.difficulty = 1;
            enemy.applyType();

            assert.strictEqual(enemy.height, Enemy.height);
            assert.strictEqual(enemy.width, Enemy.width);
            assert.strictEqual(enemy.lifes, 1);
            assert.strictEqual(enemy.shootTimer, 160);
            assert.ok(enemy.speedX <= -2 && enemy.speedX >= -3);
            assert.strictEqual(enemy.speedY, 0);
            assert.strictEqual(enemy.value, 10);
        });

        it('should set properties correctly for type "purple"', () => {
            enemy.type = 'purple';
            enemy.difficulty = 1;
            enemy.applyType();

            assert.strictEqual(enemy.height, Enemy.height);
            assert.strictEqual(enemy.width, Enemy.width);
            assert.strictEqual(enemy.lifes, 1);
            assert.strictEqual(enemy.shootTimer, 160);
            assert.ok(enemy.speedX <= -1 && enemy.speedX >= -2);
            assert.strictEqual(enemy.speedY, 5);
            assert.strictEqual(enemy.value, 12);
        });

        it('should set properties correctly for type "orange"', () => {
            enemy.type = 'orange';
            enemy.difficulty = 1;
            enemy.applyType();

            assert.strictEqual(enemy.height, Enemy.height * 1.8);
            assert.strictEqual(enemy.width, Enemy.width * 1.8);
            assert.strictEqual(enemy.lifes, 1);
            assert.strictEqual(enemy.shootTimer, 160);
            assert.ok(enemy.speedX <= -1 && enemy.speedX >= -2);
            assert.ok(enemy.speedY <= 1 && enemy.speedY >= -1);
            assert.strictEqual(enemy.value, 20);
        });

        it('should set properties correctly for type "darkred"', () => {
            enemy.type = 'darkred';
            enemy.difficulty = 1;
            enemy.applyType();


            assert.strictEqual(enemy.lifes, 3);
            assert.strictEqual(enemy.shootTimer, 160);
            assert.strictEqual(enemy.speedX, -1);
            assert.strictEqual(enemy.speedY, 0);
            assert.strictEqual(enemy.value, 25);
        });

        it('should set properties correctly for type "boss"', () => {
            enemy.type = 'boss';
            enemy.difficulty = 1;
            enemy.applyType();

            assert.strictEqual(enemy.height, Enemy.height * 5);
            assert.strictEqual(enemy.width, Enemy.width * 5);
            assert.strictEqual(enemy.lifes, 25);
            assert.strictEqual(enemy.shootTimer, 80);
            assert.strictEqual(enemy.speedX, -0.9);
            assert.ok(enemy.speedY <= 1 && enemy.speedY >= -1);
            assert.strictEqual(enemy.value, 50);
        });
    });

    describe('update', () => {
        it('should update ennemy position x correctly', () => {
            const enemy = new Enemy(100, 100, 1);
            const entitySpeedMultiplier = 2;
            let oldPosX = enemy.posX;
            enemy.update(null, entitySpeedMultiplier);
            let newPosX = oldPosX + enemy.speedX * entitySpeedMultiplier;
            newPosX = Math.round(newPosX * 100) / 100;
            assert.strictEqual(enemy.posX, newPosX);
        });
        it('should update ennemy position y correctly', () => {
            const enemy = new Enemy(100, 100, 1);
            const entitySpeedMultiplier = 2;
            let oldPosY = enemy.posY;
            enemy.update(null, entitySpeedMultiplier);
            let newPosY = oldPosY + enemy.speedY * entitySpeedMultiplier;
            newPosY = Math.round(newPosY * 100) / 100;
            assert.strictEqual(enemy.posY, newPosY);
        });
    });
    describe('getHurt', () => {
        it('should return true if enemy dies', () => {
            const enemy = new Enemy(100, 100, 1);
            const waveManager = new WavesManager();

            const result = enemy.getHurt(waveManager);

            assert.strictEqual(result, true);
        });

        it('should return false if enemy survives', () => {
            const enemy = new Enemy(100, 100, 1);
            const waveManager = new WavesManager();
            enemy.lifes = 2;

            const result = enemy.getHurt(waveManager);

            assert.strictEqual(result, false);
        });

        it('should decrease enemy lifes if hit', () => {
            const enemy = new Enemy(100, 100, 1);
            const waveManager = new WavesManager();

            waveManager.waveMaxNumberOfEnemys = 5;
            waveManager.waveNumberOfEnemysSpawned = 5;
            enemy.lifes = 2;
            assert.strictEqual(enemy.lifes, 2);
            enemy.getHurt(waveManager);
            assert.strictEqual(enemy.lifes, 1);
            assert.strictEqual(enemy.isDead, false);
            enemy.getHurt(waveManager);
            assert.strictEqual(enemy.lifes, 0);
            assert.strictEqual(enemy.isDead, true);
        });


    });

    describe('fate', () => {
        it('should respawn enemy if wave is not full', () => {
            const enemy = new Enemy(100, 100, 1);
            const waveManager = new WavesManager();
            waveManager.waveNumberOfEnemysSpawned = 4;

            enemy.fate(waveManager);

            assert.strictEqual(waveManager.waveNumberOfEnemysSpawned, 5);
            assert.strictEqual(enemy.isDead, false);
        });

        it('should kill enemy if wave is full', () => {
            const enemy = new Enemy(100, 100, 1);
            const waveManager = new WavesManager();
            waveManager.waveNumberOfEnemysSpawned = 10;

            enemy.fate(waveManager);

            assert.strictEqual(enemy.isDead, true);
        });
    });

    describe('respawn', () => {
        it('should reset enemy properties', () => {
            const enemy = new Enemy(100, 100, 1);
            const waveManager = new WavesManager();

            enemy.respawn(waveManager);

            assert.strictEqual(enemy.isDead, false);

        });
    });


    describe('Enemy movement update', () => {
        it('should update enemy position', () => {
            const enemy = new Enemy(100, 100, 1);
            enemy.update(new WavesManager(), 1);
            assert.strictEqual(enemy.posX == 100, false);
            assert.strictEqual(enemy.posY, 100);
        });
    });

    describe('Enemy death', () => {
        it('should mark the enemy as dead', () => {
            const enemy = new Enemy(100, 100, 1);
            enemy.die();
            assert.strictEqual(enemy.isDead, true);
        });
    });


    describe('Enemy respawn', () => {
        it('should respawn enemy with correct attributes', () => {
            const wavesManager = new WavesManager();
            const enemy = new Enemy(100, 100, 1);
            enemy.respawn(wavesManager);
        });
    });

    describe('Enemy type specific attributes', () => {
        it('should apply attributes based on enemy type', () => {
            const enemy = new Enemy(100, 100, 1);
            enemy.type = 'darkred';
            enemy.applyType();
            assert.strictEqual(enemy.lifes, 3);
            assert.strictEqual(enemy.height, 92);
            assert.strictEqual(enemy.width, 92);
            assert.strictEqual(enemy.speedX, -1);
            assert.strictEqual(enemy.speedY, 0);
            assert.strictEqual(enemy.value, 25);

        });
    });


    describe('Enemy shooting', () => {
        it('should create a new shot when shooting', () => {
            const enemy = new Enemy(100, 100, 1);
            enemy.shoot();
            assert.strictEqual(enemy.shots.length, 1);
        });
    });

    describe('Enemy collision with player shots', () => {
        it('should detect collision with player shots', () => {
            const game = new Game(1);
            game.init();
            const enemy = new Enemy(100, 100, 1);
            game.players.set('player', new Player(100, 100, "Willy"));
            game.enemy = enemy;
            const playerShot = {
                posX: 100,
                posY: 100,
                active: true,
            };
            assert.strictEqual(enemy.shots.length, 0);
            enemy.shots.push(playerShot);
            assert.strictEqual(enemy.shots.length, 1);
            enemy.EnemyShotsCollideWithPlayer(game, game.players.get('player'));
            assert.strictEqual(enemy.shots.length, 1);
        });
    });

});
