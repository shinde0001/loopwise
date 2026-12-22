#include <iostream>
#include <vector>

void correct(const std::vector<int>& loads) {
    for (int& load : loads) { load -= 10; }
}

int main() {
    std::vector<int> day = {540, 320};
    correct(day);
    std::cout << day.front() << "\n";
    return 0;
}
