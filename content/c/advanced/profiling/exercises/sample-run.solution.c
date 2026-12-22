#include <stdio.h>

int main(void) {
    int period, n;
    int id[10], ms[10];
    if (scanf("%d %d", &period, &n) != 2 || period < 1 || n < 1 || n > 10) {
        return 1;
    }
    int total = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d %d", &id[i], &ms[i]) != 2 || id[i] < 0 || id[i] > 3) {
            return 1;
        }
        total += ms[i];
    }
    int samples[4] = {0, 0, 0, 0};
    for (int t = period; t < total; t += period) {
        int start = 0;
        for (int i = 0; i < n; i++) {
            if (t >= start && t < start + ms[i]) {
                samples[id[i]]++;
                break;
            }
            start += ms[i];
        }
    }
    printf("Samples: f0=%d f1=%d f2=%d f3=%d\n", samples[0], samples[1], samples[2], samples[3]);
    int hottest = 0;
    for (int f = 1; f < 4; f++) {
        if (samples[f] > samples[hottest]) {
            hottest = f;
        }
    }
    printf("Hottest: f%d\n", hottest);
    return 0;
}
