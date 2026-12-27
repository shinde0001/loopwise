#include <stdio.h>

#define INPUTS 25
#define SLIPS 60
#define TRAIN 40

struct record { int box; int label; int x[INPUTS]; };

static const char *shapes[3] = {
    ".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."};
static const int digits[3] = {0, 1, 7};
static unsigned seed = 1;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

/* The nearest training slip. A different box counts like 10 pixels per box. */
static int predict(const struct record *all, struct record wanted, int use_box) {
    int smallest = 1000, answer = -1;
    for (int r = 0; r < TRAIN; r++) {
        int difference = 0;
        for (int i = 0; i < INPUTS; i++) {
            difference += all[r].x[i] != wanted.x[i];
        }
        if (use_box) {
            int apart = all[r].box - wanted.box;
            difference += 10 * (apart < 0 ? -apart : apart);
        }
        if (difference < smallest) {
            smallest = difference;
            answer = all[r].label;
        }
    }
    return answer;
}

int main(void) {
    static struct record all[SLIPS];
    for (int s = 0; s < SLIPS; s++) {
        all[s].label = digits[s % 3];
        all[s].box = s % 3 + 1;             /* the archive sorted the slips by digit */
        for (int i = 0; i < INPUTS; i++) {
            int ink = shapes[s % 3][i] == '#';
            all[s].x[i] = random_below(100) < 30 ? !ink : ink;
        }
    }
    int pixels = 0, with_box = 0, in_use = 0;
    for (int s = TRAIN; s < SLIPS; s++) {
        struct record fresh = all[s];
        pixels += predict(all, fresh, 0) == fresh.label;
        with_box += predict(all, fresh, 1) == fresh.label;
        fresh.box = 0;                      /* a new slip is not in a box yet */
        in_use += predict(all, fresh, 1) == fresh.label;
    }
    printf("test, pixels only:         %d of 20 right\n", pixels);
    printf("test, with the box number: %d of 20 right\n", with_box);
    printf("in use, not in a box yet:  %d of 20 right\n", in_use);
    return 0;
}
