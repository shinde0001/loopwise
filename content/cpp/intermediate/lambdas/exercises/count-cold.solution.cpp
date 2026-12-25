#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    int limit = 0;
    std::cin >> limit;
    std::vector<int> temps;
    int t = 0;
    while (std::cin >> t) {
        temps.push_back(t);
    }
    auto cold = std::count_if(temps.begin(), temps.end(), [limit](int x) { return x < limit; });
    std::cout << "Below " << limit << ": " << cold << "\n";
    return 0;
}
