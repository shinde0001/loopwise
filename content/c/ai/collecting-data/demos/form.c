#include <stdio.h>

struct slip {
    int number;
    char picture[5][6];
    int label;
    const char *place;
    const char *collected;
};

int main(void) {
    struct slip s = {
        .number = 41,
        .picture = {"#####", "....#", "...#.", "..#..", "..#.."},
        .label = 7,
        .place = "village",
        .collected = "2026-03-02",
    };
    printf("slip %d, %s, %s, label %d\n", s.number, s.place, s.collected, s.label);
    for (int row = 0; row < 5; row++) {
        printf("%s\n", s.picture[row]);
    }
    return 0;
}
