#define NDEBUG
#include <assert.h>
#include <stdio.h>

int take(int *stock, int notes) {
    *stock = *stock - notes;
    return *stock;
}

int main(void) {
    int stock = 40;
    assert(take(&stock, 3) >= 0);
    printf("Stock: %d\n", stock);
    return 0;
}
