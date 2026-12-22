#include <iostream>
#include <vector>

int heaviest(const std::vector<int>& loads) {
    int best = loads.front();
    for (int load : loads) {
        if (load > best) { best = load; }
    }
    return best;
}

int main() {
    std::vector<int> stormyDay;
    std::cout << heaviest(stormyDay) << "\n";
    return 0;
}
