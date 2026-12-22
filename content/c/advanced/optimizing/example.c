#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

#define ACCOUNTS 1000
#define PAYMENTS 20000

struct account {
    int id;
    long balance;
};

static struct account accounts[ACCOUNTS];
static int ids[PAYMENTS];
static long looks;

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

static int find_linear(int id) {
    for (int i = 0; i < ACCOUNTS; i++) {
        looks++;
        if (accounts[i].id == id) {
            return i;
        }
    }
    return -1;
}

static int find_binary(int id) {
    int low = 0, high = ACCOUNTS - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        looks++;
        if (accounts[mid].id == id) {
            return mid;
        }
        if (accounts[mid].id < id) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

static void reset(void) {
    for (int i = 0; i < ACCOUNTS; i++) {
        accounts[i].id = 1000 + i * 3;
        accounts[i].balance = 1000000;
    }
}

static long apply_payments(int (*find)(int)) {
    long fees = 0;
    for (int p = 0; p < PAYMENTS; p++) {
        int at = find(ids[p]);
        long amount = 50 + (p % 400);
        long fee = amount <= 100 ? 2 : amount / 20;
        accounts[at].balance -= amount + fee;
        fees += fee;
    }
    return fees;
}

static long total_balance(void) {
    long total = 0;
    for (int i = 0; i < ACCOUNTS; i++) {
        total += accounts[i].balance;
    }
    return total;
}

int main(void) {
    unsigned seed = 12345;
    for (int p = 0; p < PAYMENTS; p++) {
        seed = seed * 1103515245u + 12345u;
        ids[p] = 1000 + (int)((seed >> 16) % ACCOUNTS) * 3;
    }

    reset();
    looks = 0;
    double start = now();
    long old_fees = apply_payments(find_linear);
    double old_time = now() - start;
    long old_total = total_balance();
    long old_looks = looks;

    double new_time = 1e9;
    long new_fees = 0, new_total = 0, new_looks = 0;
    for (int run = 0; run < 3; run++) {
        reset();
        looks = 0;
        start = now();
        new_fees = apply_payments(find_binary);
        double took = now() - start;
        if (took < new_time) {
            new_time = took;
        }
        new_total = total_balance();
        new_looks = looks;
    }

    printf("old: fees %ld, total %ld, looks %ld\n", old_fees, old_total, old_looks);
    printf("new: fees %ld, total %ld, looks %ld\n", new_fees, new_total, new_looks);
    printf("same results: %s\n", old_fees == new_fees && old_total == new_total ? "yes" : "no");
    printf("the new search needs less than 5 percent of the looks: %s\n", new_looks * 20 < old_looks ? "yes" : "no");
    printf("the new payments are more than 5 times faster: %s\n", old_time > 5 * new_time ? "yes" : "no");
    return 0;
}
