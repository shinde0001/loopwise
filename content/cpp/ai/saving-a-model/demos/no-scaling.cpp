#include <iostream>

int main() {
    float weight = 2;
    float bias = 6;
    float mean = 250;
    float spread = 100;
    float visitors = 400;
    std::cout << "with the scaling:    " << weight * (visitors - mean) / spread + bias << " minutes\n";
    std::cout << "without the scaling: " << weight * visitors + bias << " minutes\n";
    return 0;
}
