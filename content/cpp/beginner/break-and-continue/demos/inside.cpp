#include <iostream>

int main() {
    int sum = 0;

    for (int day = 1; day <= 6; day++) {
        if (day == 2) {
            continue;
        }
        if (day == 5) {
            break;
        }
        sum += day;
    }
    std::cout << "Sum: " << sum << "\n";
    return 0;
}
