#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// The rules: an adult pays 2450 cents. A child under 12 pays half.
// A group of 10 people or more gets 10% off the total, rounded down to whole cents.
//
// Three comments from the review:
// - "A child of 12 is not a child here. Read the rule again."
// - "A group of exactly 10 gets no discount."
// - "Large totals lose cents. Multiply first, then divide."
int price(const std::vector<int>& ages) {
    int total = 0;
    for (int age : ages) {
        total += age <= 12 ? 1225 : 2450;
    }
    if (ages.size() > 10) {
        total = total / 100 * 90;
    }
    return total;
}

int main() {
    std::string line;
    // Each line is one group: the ages of its people.
    while (std::getline(std::cin, line)) {
        std::istringstream words(line);
        std::vector<int> ages;
        int age = 0;
        while (words >> age) {
            ages.push_back(age);
        }
        std::cout << "group of " << ages.size() << ": " << price(ages) << " cents\n";
    }
    return 0;
}
