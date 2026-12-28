#include <iostream>

int parameters(int inputs, int neurons) {
    return neurons * (inputs + 1);
}

int main() {
    int hidden = parameters(25, 6);
    int output = parameters(6, 3);
    std::cout << "the line:      " << parameters(1, 1) << "\n";
    std::cout << "one neuron:    " << parameters(25, 1) << "\n";
    std::cout << "whole network: " << hidden << " + " << output << " = " << hidden + output << "\n";
    return 0;
}
