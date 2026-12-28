#include <iostream>

int main() {
    const int usual = 4;
    int week = 0;
    int in_a_row = 0;
    int alarm = 0;
    int share = 0;
    while (std::cin >> share) {
        ++week;
        bool strange = share > 2 * usual;
        in_a_row = strange ? in_a_row + 1 : in_a_row;  // Not finished: a normal week should change something.
        if (in_a_row == 2 && alarm == 0) {
            alarm = week;
        }
    }
    if (alarm > 0) {
        std::cout << "alarm in week " << alarm << "\n";
    } else {
        std::cout << "no alarm in " << week << " weeks\n";
    }
    return 0;
}
