#include <stdio.h>

/* How many of the 25 pixels are different in two pictures? */
static int difference(const char a[5][6], const char b[5][6]) {
    int count = 0;
    for (int row = 0; row < 5; row++) {
        for (int col = 0; col < 5; col++) {
            if (a[row][col] != b[row][col]) {
                count++;
            }
        }
    }
    return count;
}

int main(void) {
    const char tomas_1[5][6]    = {"..#..", ".##..", "..#..", "..#..", ".###."};
    const char tomas_7[5][6]    = {"#####", "....#", "...#.", "..#..", "..#.."};
    const char customer_7[5][6] = {".##..", "..#..", ".###.", "..#..", "..#.."};

    int to_1 = difference(customer_7, tomas_1);
    int to_7 = difference(customer_7, tomas_7);
    printf("the customer's 7 and the 1 of Tomas: %d pixels differ\n", to_1);
    printf("the customer's 7 and the 7 of Tomas: %d pixels differ\n", to_7);
    printf("most similar, so the answer is: %d\n", to_1 < to_7 ? 1 : 7);
    return 0;
}
