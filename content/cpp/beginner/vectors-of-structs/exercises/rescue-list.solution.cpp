#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Helper {
    std::string name;
    int minutes = 0;
};

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<Helper> helpers;
    for (int i = 0; i < n; i++) {
        Helper h;
        std::cin >> h.name >> h.minutes;
        helpers.push_back(h);
    }

    std::sort(helpers.begin(), helpers.end(), [](const Helper& a, const Helper& b) {
        if (a.minutes != b.minutes) {
            return a.minutes < b.minutes;
        }
        return a.name < b.name;
    });
    for (const Helper& h : helpers) {
        std::cout << h.minutes << " min: " << h.name << "\n";
    }
    return 0;
}
