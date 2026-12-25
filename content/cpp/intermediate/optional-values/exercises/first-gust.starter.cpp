#include <iostream>
#include <optional>
#include <vector>

int main() {
    int limit = 0;
    std::cin >> limit;
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    std::cout << "Never above " << limit << "\n";
    return 0;
}
