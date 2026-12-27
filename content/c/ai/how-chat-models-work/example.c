#include <math.h>
#include <stdio.h>

enum { WORDS = 4, NEXT = 3, NUMBERS = 2 };
enum { THE, RIVER, SAVINGS, BANK };

static const char *const words[WORDS] = {"the", "river", "savings", "bank"};
static const float lists[WORDS][NUMBERS] = {{0, 0}, {2, 0}, {0, 2}, {1, 1}};
static const char *const next_words[NEXT] = {"flooded", "opened", "is"};
static const float out[NEXT][NUMBERS] = {{2, 0}, {0, 2}, {0.8f, 0.8f}};

float match(const float a[NUMBERS], const float b[NUMBERS]) {
    float sum = 0.0f;
    for (int k = 0; k < NUMBERS; k++) {
        sum += a[k] * b[k];
    }
    return sum;
}

void to_shares(float v[], int n) {
    float total = 0.0f;
    for (int i = 0; i < n; i++) {
        v[i] = expf(v[i]);
        total += v[i];
    }
    for (int i = 0; i < n; i++) {
        v[i] = v[i] / total;
    }
}

int main(void) {
    int texts[2][3] = {{THE, RIVER, BANK}, {THE, SAVINGS, BANK}};
    for (int t = 0; t < 2; t++) {
        const int *text = texts[t];
        float share[3];
        for (int i = 0; i < 3; i++) {
            share[i] = match(lists[text[2]], lists[text[i]]);
        }
        to_shares(share, 3);

        float mix[NUMBERS] = {0.0f, 0.0f};
        for (int i = 0; i < 3; i++) {
            for (int k = 0; k < NUMBERS; k++) {
                mix[k] += share[i] * lists[text[i]][k];
            }
        }
        printf("%s %s %s: water %.2f, money %.2f\n", words[text[0]], words[text[1]], words[text[2]], mix[0], mix[1]);

        float chance[NEXT];
        for (int j = 0; j < NEXT; j++) {
            chance[j] = match(mix, out[j]);
        }
        to_shares(chance, NEXT);
        for (int j = 0; j < NEXT; j++) {
            printf("   %-8s %.2f\n", next_words[j], chance[j]);
        }
    }
    return 0;
}
