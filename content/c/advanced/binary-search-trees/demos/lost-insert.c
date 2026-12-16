#include <stdio.h>
#include <stdlib.h>

struct Node {
    int number;
    struct Node *left;
    struct Node *right;
};

struct Node *insert(struct Node *root, int number) {
    if (root == NULL) {
        struct Node *node = malloc(sizeof *node);
        if (node == NULL) {
            return NULL;
        }
        node->number = number;
        node->left = NULL;
        node->right = NULL;
        return node;
    }
    if (number < root->number) {
        insert(root->left, number);
    } else if (number > root->number) {
        insert(root->right, number);
    }
    return root;
}

void print_in_order(const struct Node *root) {
    if (root == NULL) {
        return;
    }
    print_in_order(root->left);
    printf("%d ", root->number);
    print_in_order(root->right);
}

int main(void) {
    struct Node *root = NULL;
    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    print_in_order(root);
    printf("\n");
    return 0;
}
