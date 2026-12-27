#include <stdio.h>

#define READINGS 8
#define NO_READING -999.0f
#define LOWEST -40.0f
#define HIGHEST 125.0f

struct reading {
    int minute;
    float degrees;
};

int main(void) {
    const struct reading raw[READINGS] = {
        {1, 30.1f}, {2, 29.8f}, {3, NO_READING}, {4, 30.4f},
        {4, 30.4f}, {5, 304.0f}, {6, 71.5f}, {7, 30.2f},
    };
    struct reading clean[READINGS];
    int kept = 0, missing = 0, wrong = 0, copies = 0;

    for (int i = 0; i < READINGS; i++) {
        const char *decision = "keep";
        if (raw[i].degrees == NO_READING) {
            decision = "leave out: no reading";
            missing++;
        } else if (raw[i].degrees < LOWEST || raw[i].degrees > HIGHEST) {
            decision = "leave out: impossible value";
            wrong++;
        } else if (kept > 0 && clean[kept - 1].minute == raw[i].minute
                   && clean[kept - 1].degrees == raw[i].degrees) {
            decision = "leave out: sent twice";
            copies++;
        } else {
            clean[kept] = raw[i];
            kept++;
        }
        printf("minute %d %7.1f  %s\n", raw[i].minute, raw[i].degrees, decision);
    }
    printf("%d raw = %d kept + %d missing + %d wrong + %d copies\n", READINGS, kept, missing, wrong, copies);
    return 0;
}
