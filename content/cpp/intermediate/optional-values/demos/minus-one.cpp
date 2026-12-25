#include <iostream>
#include <vector>

// Gives back -1 if there are no readings.
int strongest(const std::vector<int>& winds) {
    int best = -1;
    for (int w : winds) {
        if (w > best) {
            best = w;
        }
    }
    return best;
}

int main() {
    std::vector<int> summer_night;
    std::cout << "Strongest: " << strongest(summer_night) << " km/h\n";
    return 0;
}
