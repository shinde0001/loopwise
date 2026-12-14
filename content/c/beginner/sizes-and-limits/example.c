#include <limits.h>
#include <stdio.h>

int main(void) {
    int largest = INT_MAX;
    long long one_more = largest;

    one_more = one_more + 1;
    printf("An int takes %zu bytes\n", sizeof(int));
    printf("Largest int: %d\n", largest);
    printf("One more: %lld\n", one_more);
    return 0;
}
