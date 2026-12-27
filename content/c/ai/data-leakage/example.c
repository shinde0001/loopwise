#include <stdio.h>

#define INPUTS 25
#define SLIPS 60
#define RECORDS (2 * SLIPS)
#define TEST 40

struct record {
    int slip;
    int label;
    int x[INPUTS];
};

static const char *shapes[3] = {
    ".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."};
static const int digits[3] = {0, 1, 7};
static unsigned seed = 1;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

static void make_records(struct record *all) {
    for (int s = 0; s < SLIPS; s++) {
        struct record first = {.slip = s, .label = digits[s % 3]};
        for (int i = 0; i < INPUTS; i++) {
            first.x[i] = shapes[s % 3][i] == '#';
            if (random_below(100) < 30) {
                first.x[i] = !first.x[i];
            }
        }
        all[2 * s] = first;
        all[2 * s + 1] = first;
        int spot = random_below(INPUTS);
        all[2 * s + 1].x[spot] = !first.x[spot];
    }
}

static int nearest_label(const struct record *all, const int *is_test, const int *x) {
    int smallest = INPUTS + 1, answer = -1;
    for (int r = 0; r < RECORDS; r++) {
        int difference = 0;
        for (int i = 0; i < INPUTS; i++) {
            difference += all[r].x[i] != x[i];
        }
        if (!is_test[r] && difference < smallest) {
            smallest = difference;
            answer = all[r].label;
        }
    }
    return answer;
}

static int count_right(const struct record *all, const int *is_test) {
    int right = 0;
    for (int r = 0; r < RECORDS; r++) {
        if (is_test[r]) {
            right += nearest_label(all, is_test, all[r].x) == all[r].label;
        }
    }
    return right;
}

int main(void) {
    static struct record all[RECORDS];
    int order[RECORDS];
    int mixed[RECORDS] = {0}, by_slip[RECORDS] = {0};
    make_records(all);

    for (int r = 0; r < RECORDS; r++) {
        order[r] = r;
        by_slip[r] = all[r].slip >= SLIPS - TEST / 2;
    }
    for (int r = RECORDS - 1; r > 0; r--) {
        int j = random_below(r + 1);
        int keep = order[r];
        order[r] = order[j];
        order[j] = keep;
    }
    for (int i = 0; i < TEST; i++) {
        mixed[order[i]] = 1;
    }

    printf("records shuffled:    %d of %d right\n", count_right(all, mixed), TEST);
    printf("slips kept together: %d of %d right\n", count_right(all, by_slip), TEST);
    return 0;
}
