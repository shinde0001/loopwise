#include <iostream>
#include <vector>

std::vector<int> above(const std::vector<int>& loads, int limit) {
    std::vector<int> result;
    for (int load : loads) {
        if (load > limit) { result.push_back(load); }
    }
    return result;
}

int main() {
    std::vector<int> day = {540, 320, 610, 480};
    std::vector<int> heavy = above(day, 500);
    std::cout << heavy.size() << " of " << day.size() << " rides were heavy\n";
    return 0;
}
