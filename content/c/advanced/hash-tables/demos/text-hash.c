#include <stdio.h>

unsigned int sum_hash(const char *text) {
    unsigned int h = 0;
    for (int i = 0; text[i] != '\0'; i++) {
        h = h + (unsigned char)text[i];
    }
    return h;
}

unsigned int mix_hash(const char *text) {
    unsigned int h = 5381;
    for (int i = 0; text[i] != '\0'; i++) {
        h = h * 33 + (unsigned char)text[i];
    }
    return h;
}

int main(void) {
    int size = 1009;
    int sum_counts[1009] = {0};
    int mix_counts[1009] = {0};
    for (int i = 0; i < 1000; i++) {
        char card[5];
        snprintf(card, sizeof card, "C%03d", i);
        sum_counts[sum_hash(card) % size]++;
        mix_counts[mix_hash(card) % size]++;
    }
    int sum_longest = 0;
    int mix_longest = 0;
    int sum_used = 0;
    int mix_used = 0;
    for (int b = 0; b < size; b++) {
        if (sum_counts[b] > sum_longest) {
            sum_longest = sum_counts[b];
        }
        if (mix_counts[b] > mix_longest) {
            mix_longest = mix_counts[b];
        }
        if (sum_counts[b] > 0) {
            sum_used++;
        }
        if (mix_counts[b] > 0) {
            mix_used++;
        }
    }
    printf("sum of the letters: %3d buckets used, longest chain %3d\n", sum_used, sum_longest);
    printf("multiply and add:   %3d buckets used, longest chain %3d\n", mix_used, mix_longest);
    printf("sum hash of ab and ba: %u %u\n", sum_hash("ab"), sum_hash("ba"));
    return 0;
}
