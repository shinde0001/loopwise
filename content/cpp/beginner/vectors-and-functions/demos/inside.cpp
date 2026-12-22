#include <iostream>
#include <vector>

void addToCopy(std::vector<int> loads) {
    loads.push_back(75);
}

void addToOriginal(std::vector<int>& loads) {
    loads.push_back(75);
}

int main() {
    std::vector<int> day = {540, 320};
    addToCopy(day);
    addToOriginal(day);
    std::cout << day.size() << "\n";
    return 0;
}
