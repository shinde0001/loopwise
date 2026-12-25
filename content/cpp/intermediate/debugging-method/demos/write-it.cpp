#include <iostream>
#include <vector>

int count_rising(const std::vector<int>& wind) {
    int count = 0;
    for (std::size_t i = 1; i + 1 < wind.size(); i++) {
        if (wind[i] > wind[i - 1]) {
            count++;
        }
    }
    return count;
}

int main() {
    std::cout << count_rising({10, 20, 30}) << "\n";
    std::cout << count_rising({30, 20, 10}) << "\n";
    return 0;
}
