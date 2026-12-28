#include <iostream>
#include <iomanip>
#include <vector>

int main() {
    std::vector<int> y{0, 1, 7, 7, 1, 0, 1, 7, 0, 1};
    std::vector<int> p{0, 1, 7, 1, 1, 0, 7, 7, 0, 1};
    int right = 0;
    for (std::size_t i = 0; i < y.size(); ++i) {
        if (p[i] == y[i]) {
            ++right;
        } else {
            std::cout << "picture " << i << ": it is a " << y[i] << ", the answer was " << p[i] << "\n";
        }
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << right << " of 10 right, accuracy " << right / 10.0f << "\n";
    return 0;
}
