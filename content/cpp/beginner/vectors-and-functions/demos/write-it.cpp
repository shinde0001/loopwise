#include <iostream>
#include <vector>

int countHeavy(const std::vector<int>& loads) {
    // This counts every load. Count only the loads above 500.
    int n = 0;
    for (int load : loads) {
        std::cout << load << " ";
        n++;
    }
    return n;
}

int main() {
    std::vector<int> monday = {540, 320, 610};
    std::vector<int> tuesday = {200, 505};
    std::cout << "Monday: " << countHeavy(monday) << "\n";
    std::cout << "Tuesday: " << countHeavy(tuesday) << "\n";
    return 0;
}
