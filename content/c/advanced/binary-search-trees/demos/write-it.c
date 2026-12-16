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
        root->left = insert(root->left, number);
    } else if (number > root->number) {
        root->right = insert(root->right, number);
    }
    return root;
}

int smallest(const struct Node *root) {
    const struct Node *node = root;
    while (node->left != NULL) {
        node = node->left;
    }
    return node->number;
}

void free_tree(struct Node *root) {
    if (root == NULL) {
        return;
    }
    free_tree(root->left);
    free_tree(root->right);
    free(root);
}

int main(void) {
    int numbers[5] = {40, 20, 60, 10, 30};
    struct Node *root = NULL;
    for (int i = 0; i < 5; i++) {
        root = insert(root, numbers[i]);
    }
    printf("smallest: %d\n", smallest(root));
    free_tree(root);
    return 0;
}
