#include <stdio.h>

#define N 8

static int find_linear(const int *list, int n, int wanted) {
    for (int i = 0; i < n; i++) {
        if (list[i] == wanted) {
            return i;
        }
    }
    return -1;
}

static int find_binary(const int *list, int n, int wanted) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (list[mid] == wanted) {
            return mid;
        }
        if (list[mid] < wanted) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    int sorted[N] = {3, 8, 15, 20, 31, 42, 57, 60};
    int shuffled[N] = {42, 3, 60, 15, 8, 57, 20, 31};
    int differ_sorted = 0, differ_shuffled = 0;
    for (int i = 0; i < N; i++) {
        if (find_linear(sorted, N, sorted[i]) != find_binary(sorted, N, sorted[i])) {
            differ_sorted++;
        }
        if (find_linear(shuffled, N, shuffled[i]) != find_binary(shuffled, N, shuffled[i])) {
            differ_shuffled++;
        }
    }
    printf("sorted list: the two searches disagree %d times\n", differ_sorted);
    printf("shuffled list: the two searches disagree %d times\n", differ_shuffled);
    return 0;
}
