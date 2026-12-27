#include <stdio.h>

int main(void) {
    int examples = 0, batch = 0, epochs = 0;
    if (scanf("%d %d %d", &examples, &batch, &epochs) != 3 || batch < 1) {
        return 1;
    }
    int per_epoch = examples / batch; /* What happens to the examples that are left? */
    printf("steps in one epoch %d\n", per_epoch);
    printf("steps in all %d\n", per_epoch * epochs);
    return 0;
}
