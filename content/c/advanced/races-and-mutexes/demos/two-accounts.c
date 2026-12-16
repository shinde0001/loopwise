#include <pthread.h>
#include <stdio.h>

typedef struct {
    int balance;
    pthread_mutex_t lock;
} Account;

typedef struct {
    Account *from;
    Account *to;
    int first_is_from;
} Transfer;

static void *move_many(void *arg) {
    Transfer *t = arg;
    Account *first = t->first_is_from ? t->from : t->to;
    Account *second = t->first_is_from ? t->to : t->from;
    for (int i = 0; i < 1000; i++) {
        pthread_mutex_lock(&first->lock);
        pthread_mutex_lock(&second->lock);
        t->from->balance = t->from->balance - 1;
        t->to->balance = t->to->balance + 1;
        pthread_mutex_unlock(&second->lock);
        pthread_mutex_unlock(&first->lock);
    }
    return NULL;
}

int main(void) {
    Account a = {500, PTHREAD_MUTEX_INITIALIZER};
    Account b = {500, PTHREAD_MUTEX_INITIALIZER};
    Account *low = &a;
    Account *high = &b;
    if (low > high) {
        low = &b;
        high = &a;
    }
    Transfer ab = {&a, &b, low == &a};
    Transfer ba = {&b, &a, low == &b};
    pthread_t x;
    pthread_t y;
    pthread_create(&x, NULL, move_many, &ab);
    pthread_create(&y, NULL, move_many, &ba);
    pthread_join(x, NULL);
    pthread_join(y, NULL);
    printf("a %d, b %d, total %d\n", a.balance, b.balance, a.balance + b.balance);
    (void)high;
    return 0;
}
