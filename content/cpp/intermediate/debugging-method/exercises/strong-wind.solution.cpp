#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// Strong wind: 60 or more.
int count_strong(const std::vector<int>& wind) {
    int count = 0;
    for (int w : wind) {
        if (w >= 60) {
            count++;
        }
    }
    return count;
}

int main() {
    std::string line = "";
    std::getline(std::cin, line);
    std::istringstream numbers(line);
    std::vector<int> wind;
    int n = 0;
    while (numbers >> n) {
        wind.push_back(n);
    }
    std::cout << "strong: " << count_strong(wind) << " of " << wind.size() << "\n";
    return 0;
}
