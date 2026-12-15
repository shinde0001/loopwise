#define NDEBUG
#include <assert.h>
#include <stdio.h>

int take(int *stock, int notes) {
    *stock = *stock - notes;
    return *stock;
}

int main(void) {
    int stock = 0;
    int notes = 0;
    scanf("%d %d", &stock, &notes);
    if (notes <= 0 || notes > stock) {
        printf("Refused\n");
    } else {
        take(&stock, notes);
        assert(stock >= 0);
    }
    printf("Stock: %d\n", stock);
    return 0;
}
