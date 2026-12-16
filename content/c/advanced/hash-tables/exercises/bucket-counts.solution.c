#include <stdio.h>

int main(void) {
    int size;
    int n;
    int counts[20] = {0};
    scanf("%d %d", &size, &n);
    for (int i = 0; i < n; i++) {
        int key;
        scanf("%d", &key);
        counts[key % size]++;
    }
    int longest = 0;
    for (int b = 0; b < size; b++) {
        printf("bucket %d: %d\n", b, counts[b]);
        if (counts[b] > longest) {
            longest = counts[b];
        }
    }
    printf("Longest chain: %d\n", longest);
    return 0;
}
