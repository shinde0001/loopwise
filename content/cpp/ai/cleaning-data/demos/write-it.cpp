#include <iostream>
#include <vector>

int main() {
    const std::vector<double> degrees{30.1, 29.8, -999.0, 30.4, 304.0, 71.5, 30.2, 30.4, -999.0};
    int missing = 0;
    int impossible = 0;
    int fine = 0;
    for (double d : degrees) {
        if (d == -999.0) {
            ++missing;
        } else if (d < -40.0 || d > 125.0) {
            ++impossible;
        } else {
            ++fine;
        }
    }
    std::cout << "missing " << missing << ", impossible " << impossible << ", usable " << fine << "\n";
    return 0;
}
