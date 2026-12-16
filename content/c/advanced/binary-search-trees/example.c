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

int search(const struct Node *root, int want, int *looks) {
    const struct Node *node = root;
    while (node != NULL) {
        (*looks)++;
        if (want == node->number) {
            return 1;
        }
        if (want < node->number) {
            node = node->left;
        } else {
            node = node->right;
        }
    }
    return 0;
}

void print_in_order(const struct Node *root) {
    if (root == NULL) {
        return;
    }
    print_in_order(root->left);
    printf("%d ", root->number);
    print_in_order(root->right);
}

int height(const struct Node *root) {
    if (root == NULL) {
        return 0;
    }
    int left = height(root->left);
    int right = height(root->right);
    return 1 + (left > right ? left : right);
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
    int numbers[8] = {50, 30, 70, 20, 40, 60, 80, 35};
    struct Node *root = NULL;
    for (int i = 0; i < 8; i++) {
        root = insert(root, numbers[i]);
    }
    print_in_order(root);
    printf("\nheight %d\n", height(root));
    int wanted[2] = {60, 65};
    for (int i = 0; i < 2; i++) {
        int looks = 0;
        int found = search(root, wanted[i], &looks);
        printf("%d: %s, looks: %d\n", wanted[i], found ? "found" : "not found", looks);
    }
    free_tree(root);
    return 0;
}
