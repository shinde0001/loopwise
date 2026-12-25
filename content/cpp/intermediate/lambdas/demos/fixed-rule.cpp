#include <algorithm>
#include <iostream>
#include <vector>

bool above_limit(int w) {
    return w > 50;
}

int main() {
    std::vector<int> winds = {38, 52, 41, 67, 45};
    int limit = 40;
    std::cout << "Limit " << limit << ": ";
    std::cout << std::count_if(winds.begin(), winds.end(), above_limit) << " gusts\n";
    return 0;
}
