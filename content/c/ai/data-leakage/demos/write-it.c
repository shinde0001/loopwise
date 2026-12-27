#include <stdio.h>

struct record { int slip; int label; };

int main(void) {
    struct record train[] = {{1, 0}, {2, 1}, {3, 7}, {4, 0}, {5, 1}, {6, 7}};
    struct record test[]  = {{3, 7}, {7, 0}, {5, 1}, {8, 7}};
    int n_train = sizeof train / sizeof train[0];
    int n_test = sizeof test / sizeof test[0];
    int shared = 0;

    for (int t = 0; t < n_test; t++) {
        for (int r = 0; r < n_train; r++) {
            if (test[t].slip == train[r].slip) {
                printf("slip %d is in both parts\n", test[t].slip);
                shared++;
                break;
            }
        }
    }
    printf("%d of %d test records are not new\n", shared, n_test);
    return 0;
}
