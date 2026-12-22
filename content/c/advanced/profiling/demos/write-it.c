#include <stdio.h>

struct tally {
    const char *name;
    long calls;
    long steps;
};

static struct tally tallies[3] = {{"parse", 0, 0}, {"check", 0, 0}, {"format", 0, 0}};

static int parse(int x) {
    tallies[0].calls++;
    tallies[0].steps += 3;
    return x + 1;
}

static int check(int x) {
    tallies[1].calls++;
    int ok = 0;
    for (int i = 0; i < 50; i++) {
        tallies[1].steps++;
        if (i == x % 50) {
            ok = 1;
        }
    }
    return ok;
}

static int format(int x) {
    tallies[2].calls++;
    tallies[2].steps += 5;
    return x * 2;
}

int main(void) {
    int sum = 0;
    for (int line = 0; line < 200; line++) {
        sum += parse(line);
        sum += check(line);
        sum += format(line);
    }
    printf("sum %d\n", sum);
    int hottest = 0;
    for (int t = 0; t < 3; t++) {
        printf("%-7s %4ld calls %6ld steps\n", tallies[t].name, tallies[t].calls, tallies[t].steps);
        if (tallies[t].steps > tallies[hottest].steps) {
            hottest = t;
        }
    }
    printf("hot spot: %s\n", tallies[hottest].name);
    return 0;
}
