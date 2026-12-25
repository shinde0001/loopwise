#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {35, 40, -999, 38};
    int sum = 0;
    for (int w : winds) {
        sum += w;
    }
    int count = static_cast<int>(winds.size());
    std::cout << "Average wind: " << sum / count << " km/h\n";
    return 0;
}
