#include <iostream>

// The user types the number of rides n, the percent for training and the percent for validation.
// The size of a part is n * percent / 100, rounded down (whole-number division).
// The test part gets everything that is left.
// Print "train 6, validation 2, test 2".
int main() {
    int n = 0;
    int train_percent = 0;
    int validation_percent = 0;
    std::cin >> n >> train_percent >> validation_percent;
    const int train = n * train_percent / 100;
    const int validation = n * validation_percent / 100;
    const int test = n - train - validation;
    std::cout << "train " << train << ", validation " << validation << ", test " << test << "\n";
    return 0;
}
