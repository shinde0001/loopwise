#include <array>
#include <iostream>
#include <string>
#include <vector>

int main() {
    const std::array<std::string, 2> names = {"ink", "rack"};
    int n = 0;
    std::cin >> n;
    std::vector<std::array<int, 2>> x(n);
    std::vector<int> y(n);
    for (int i = 0; i < n; i++) {
        std::cin >> x[i][0] >> x[i][1] >> y[i];
    }
    for (int c = 0; c < 2; c++) {
        // Look for two rows with the same value in column c and different labels.
        std::cout << names[c] << ": check it\n";
    }
    return 0;
}
