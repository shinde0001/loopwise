#include <iostream>
#include <iomanip>
#include <vector>

int main() {
    std::vector<int> y{0, 1, 7, 7, 1, 0, 1, 7, 0, 1};
    std::vector<int> digits{0, 1, 7};
    std::cout << std::fixed << std::setprecision(2);
    for (int d : digits) {
        int right = 0;
        for (int label : y) {
            right += label == d;
        }
        std::cout << "always answer " << d << ": accuracy " << right / 10.0f << "\n";
    }
    return 0;
}
