#include <iostream>
#include <vector>

int main() {
    const std::vector<double> degrees{30.1, 29.8, -999.0, 30.4, 30.2};
    double sum_all = 0.0;
    double sum_known = 0.0;
    int known = 0;
    for (double d : degrees) {
        sum_all += d;
        if (d != -999.0) {
            sum_known += d;
            ++known;
        }
    }
    std::cout << "mean with the code: " << sum_all / static_cast<double>(degrees.size()) << "\n";
    std::cout << "mean of the known " << known << ": " << sum_known / known << "\n";
    return 0;
}
