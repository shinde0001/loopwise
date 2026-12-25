#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>

int main() {
    std::vector<int> winds = {40, 55, 38, 67, 45};
    std::vector<int> gusts;
    std::copy_if(winds.begin(), winds.end(), std::back_inserter(gusts), [](int w) { return w > 50; });
    std::cout << gusts.size() << " gusts, " << winds.size() << " readings\n";
    return 0;
}
