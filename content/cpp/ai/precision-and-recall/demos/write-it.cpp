#include <iostream>
#include <vector>

int main() {
    std::vector<float> x{30, 34, 37, 31, 42, 45, 33, 50};
    std::vector<int> y{0, 0, 1, 0, 0, 1, 0, 1};
    float threshold = 40.0f;
    int alarms = 0;
    int faults = 0;
    int both = 0;
    for (std::size_t i = 0; i < x.size(); ++i) {
        int p = x[i] > threshold;
        alarms += p;
        faults += y[i];
        both += p && y[i];
    }
    std::cout << "precision " << both << " of " << alarms << "\n";
    std::cout << "recall    " << both << " of " << faults << "\n";
    return 0;
}
