#include <array>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<double, 6> degrees = {28.0, 32.0, 28.0, 32.0, 58.0, 62.0};
    double train_sum = 0.0;
    double all_sum = 0.0;
    for (int i = 0; i < 6; i++) {
        all_sum += degrees[i];
        if (i < 4) {
            train_sum += degrees[i];  // the last two are the test part
        }
    }
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "mean of the training part: " << train_sum / 4 << "\n";
    std::cout << "mean of everything:        " << all_sum / 6 << "\n";
    return 0;
}
