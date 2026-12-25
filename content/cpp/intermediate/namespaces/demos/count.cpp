#include <iostream>
#include <vector>

namespace stats {
    int count(const std::vector<int>& values, int limit) {
        int n = 0;
        for (int v : values) {
            if (v > limit) {
                n++;
            }
        }
        return n;
    }
}

int main() {
    std::vector<int> winds = {30, 55, 61, 12};
    std::cout << stats::count(winds, 50) << " strong winds\n";
    return 0;
}
