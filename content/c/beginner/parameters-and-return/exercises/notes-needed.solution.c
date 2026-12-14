#include <stdio.h>

int notes_needed(int amount, int note) {
    if (note <= 0 || amount % note != 0) {
        return -1;
    }
    return amount / note;
}

int main(void) {
    int amount = 0;
    int note = 0;
    scanf("%d %d", &amount, &note);

    int notes = notes_needed(amount, note);
    if (notes == -1) {
        printf("Not possible\n");
    } else {
        printf("Notes: %d\n", notes);
    }
    return 0;
}
