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
    /* TODO: `moves` times, move 1 from accounts[route->from] to accounts[route->to].
       Both accounts must be locked. Always lock the account with the smaller index first,
       or two threads that go in opposite ways can wait for each other forever. */
    (void)route;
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
    /* TODO: start x threads with the route `forward` and y threads with `backward`, then join all of them. */
    (void)workers;
    (void)forward;
    (void)backward;
    (void)move_many;
    printf("A: %ld\nB: %ld\nTotal: %ld\n", accounts[0].balance, accounts[1].balance, accounts[0].balance + accounts[1].balance);
    return 0;
}
