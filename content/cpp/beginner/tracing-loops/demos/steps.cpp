#include <iostream>

int main() {
    int sum = 0;

    for (int day = 2; day < 9; day += 3) {
        sum += day;
    }
    std::cout << "Sum: " << sum << "\n";
    return 0;
}
