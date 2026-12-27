#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int not_sure, week = 0, in_a_row = 0, alarm = 0;
    const int usual = 4;
    while (scanf("%d", &not_sure) == 1) {
        week++;
        bool strange = not_sure > 2 * usual;
        in_a_row = strange ? in_a_row + 1 : 0;
        if (in_a_row == 2 && alarm == 0) {
            alarm = week;
        }
    }
    if (alarm > 0) {
        printf("alarm in week %d\n", alarm);
    } else {
        printf("no alarm in %d weeks\n", week);
    }
    return 0;
}
