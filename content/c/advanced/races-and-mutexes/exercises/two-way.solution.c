#include <pthread.h>
#include <stdio.h>

typedef struct {
    long balance;
    pthread_mutex_t lock;
} Account;

typedef struct {
    int from;
    int to;
} Route;

static Account accounts[2] = {{0, PTHREAD_MUTEX_INITIALIZER}, {0, PTHREAD_MUTEX_INITIALIZER}};
static int moves = 0;

static void *move_many(void *arg) {
    Route *route = arg;
    int first = route->from < route->to ? route->from : route->to;
    int second = route->from < route->to ? route->to : route->from;
    for (int i = 0; i < moves; i++) {
        pthread_mutex_lock(&accounts[first].lock);
        pthread_mutex_lock(&accounts[second].lock);
        accounts[route->from].balance = accounts[route->from].balance - 1;
        accounts[route->to].balance = accounts[route->to].balance + 1;
        pthread_mutex_unlock(&accounts[second].lock);
        pthread_mutex_unlock(&accounts[first].lock);
    }
    return NULL;
}

int main(void) {
    int x;
    int y;
    long a;
    long b;
    if (scanf("%ld %ld %d %d %d", &a, &b, &x, &y, &moves) != 5 || x < 0 || y < 0 || x > 4 || y > 4 || moves < 0 || moves > 1000) {
        return 1;
    }
    accounts[0].balance = a;
    accounts[1].balance = b;
    Route forward = {0, 1};
    Route backward = {1, 0};
    pthread_t workers[8];
    int n = 0;
    for (int i = 0; i < x; i++) {
        pthread_create(&workers[n++], NULL, move_many, &forward);
    }
    for (int i = 0; i < y; i++) {
        pthread_create(&workers[n++], NULL, move_many, &backward);
    }
    for (int i = 0; i < n; i++) {
        pthread_join(workers[i], NULL);
    }
    printf("A: %ld\nB: %ld\nTotal: %ld\n", accounts[0].balance, accounts[1].balance, accounts[0].balance + accounts[1].balance);
    return 0;
}
