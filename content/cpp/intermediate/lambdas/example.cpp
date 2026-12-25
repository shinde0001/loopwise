#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {38, 52, 41, 67, 45};
    int limit = 50;
    auto too_windy = [limit](int w) {
        return w > limit;
    };
    auto first = std::find_if(winds.begin(), winds.end(), too_windy);
    if (first != winds.end()) {
        std::cout << "First gust: " << *first << "\n";
    }
    std::cout << "Gusts: " << std::count_if(winds.begin(), winds.end(), too_windy) << "\n";
    std::sort(winds.begin(), winds.end(), [](int a, int b) { return a > b; });
    std::cout << "Strongest: " << winds[0] << "\n";
    return 0;
}
