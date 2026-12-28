#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> next = {"eight", "nine", "ten"};
    std::vector<int> seen = {1, 18, 1};
    int all = seen[0] + seen[1] + seen[2];

    std::cout << std::fixed << std::setprecision(2);
    std::size_t best = 0;
    for (std::size_t i = 0; i < next.size(); i++) {
        std::cout << "\"The branch opens at " << next[i] << "\": " << static_cast<double>(seen[i]) / all << "\n";
        if (seen[i] > seen[best]) {
            best = i;
        }
    }
    std::cout << "The model says: " << next[best] << "\n";
    std::cout << "The sign on the door says: ten\n";
    return 0;
}
