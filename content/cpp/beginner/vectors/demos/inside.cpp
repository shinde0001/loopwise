#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    loads.push_back(540);
    loads.push_back(320);
    loads.push_back(610);
    int second = loads[1];
    loads[1] = 350;
    loads.pop_back();
    std::cout << second << " " << loads[1] << " " << loads.size() << "\n";
    return 0;
}
