**Sylvain Chevallier**
*00:00*
We'll start again the workshop. So we have a presentation from Pierre Wolinski. And he will speak about asymmetrical scaling layers. So Pierre.

**Pierre Wolinski**
*00:14*
Thank you. Thank you Sylvain and Guillaume and thank you for the invitation. So Manon said that her work was old.

*00:25*
This one is extremely old because I finished it in 2020. It's about pruning not network growing but we'll see that then may have some connection. So first I will give some context before talking about pruning One of the first interests I had just before this work was about understanding what was happening.

*00:59*
When layers were an infinite number of neurons or inputs So that kind of idea dates back from ninety-five with Radford Neal's thesis. So He tried to understand what happened when the number of neurons in a layer tends to infinity at initialization And it can be that kind of layer can be represented as a Gaussian process. So the limit exists and is a Gaussian process And that kind of idea has been used several times afterwards, for instance to develop initialization methods So the idea is that if you want to design a proper initialization method, it should work When your neural network tends to have an infinite width, so an infinite number of neurons per layer.

*02:05*
So here let's take a simple linear layer with inputs X. N inputs the pre-activation is the scalar product between the parameter the weights w and x and we add a bias b And the idea of Glorot, which is used since, is to take the variance at initialization for the initialization of the weights of one over n. That way The variance of the output remains bounded when the number of inputs tends to infinity. And and that's we'll see in this presentation, we can a bit extend that's what's the beginning of the work. We can extend it to the question what is happening when i have an inf a layer of infinite width but we want obviously that information propagates properly so the variance we made of the preactivation we made finite.

*03:20*
But also when we backpropagate through the network and we update the parameters, the update should be finite also So instead of considering just the pre-activation, we consider the pre-activation and y prime which is the preactivation after one gradient step. And we obtain for a linear layer that formula. So the difference between the two depends on the norm of the the square norm of the of the input which is usually of order n Which means that the variance of the difference between y after the update and y tends to infinity when the number of of inputs tend to infinity.

*04:12*
So Even if we initialize in such a way that the variance of the pre-activations remains bounded, if we perform one gradient step, it explodes. So the working learning rate depends on it. It must depend on And the initial question of this work was how to make the gradient descent insensitive to the width of the layers.

*04:47*
But what's the link with pruning? See. So now we consider framework where the width n of some layers change changes during training.

*05:07*
For instance you have some starting number of neurons and you prune them. In order to do pruning, there are several ways to do. At that time, there are not so many ways.

*05:24*
I will summarize them briefly here. So if we want to prune neurons, one of the first work updates from the 90, an article from LeCun, Optimal Brain Damage. Which consists in making a second order approximation of the loss after doing some arbitrary updates some given update.

*05:51*
Perform a diagonal level approximation of the Hessian. So we only take sorry we are at a local optimum. So there is no gradient.

*06:02*
The gradient term is null. is zero. We only take the diagonal of the Hessian and the idea was to measure the saliency.

*06:13*
That's what it's good it's called that are the H times of the weights squared And the saliency was used to check whether we should remove a parameter. For instance, if you have a very low curvature for some parameter, and that parameter is not too large, then you can remove it. If you have a high curvature or a parameter that is very large, maybe it's hard to remove it There is also some continuation of this work based on the second order derivative.

*06:58*
Finally, there are a lot of second order derivatives in this workshop. So but that's not all. We have to in some way enforce the parameters to go towards zero There are several ways to do that.

*07:19*
So we add, for instance, a penalty here with some penalty factor lambda, and we optimize the penalized loss here. You all know the lasso penalty, yes, but it's not very efficient if if you want to prune entire neurons because the lasso penalty forces parameters towards zero to to tend towards zero without any structure. So there are some other methods like the group lasso.

*07:56*
So Here it's a sum of L2 norms, not squared, over groups of parameters, for instance neurons or convolution filters So here WG represents, for instance, one neural. And by using the group lasso, you enforce all simultaneously all the parameters of each group to tend towards zero. That's structure pruning.

*08:30*
And in two thousand and twenty, right just before this work so I don't think there is a given name for this one. I'll call it batch norm lasso, which corresponds to performing to use a penalty on the factor on the of the batch norm layer and that's l1 penalty so you have a neuron which may with many parameters this neuron is scaled by some batch norm layer and you perform a penalty on the scaling. So that's a L1 penalty.

*09:14*
And that's okay. That's for So these two are structure pruning methods. So, given that context, the main question was if the initial width of a neural network tends to infinity How to build a pruning method that outputs a finite network and that works actually.

*09:50*
And that is always the same. That is that I mean by stable, the name of the pair, asymmetrical scam scaling layers for stable network pruning. So, what does it mean?

*10:05*
We start from a very large neural network, possibly infinite, virtually infinite. And we want to discover the optimal number of parameters per layer by pruning it and restricting it to a finite network. So the contributions of this work are the following.

*10:28*
First, ScaLa. So it's a way to solve that update problem that I evoked in the first slide as asymmetrical so it's it's adding a scaling I will Explain that later. And use it to perform pruning.

*11:01*
So a pruning method in such a way that the final architecture does not depend on the initial width. And I will finish the presentation with some links with more recent works with related ideas So first let's talk about scaling layers and the ScaLa method. So here is here is the ScaLa idea so we consider here one one neuron without the activation we just consider the linear parts You have the input, you multiply each input by some scaling that depends on the index of the input We multiply them by the weights W one tilde up to W N tilde And we take the result and we can send the thend it to the non-linearity.

*12:18*
So it's only a variable change. So instead of training W here, we train W tilde. with some fixed parameters here sigma one up to sigma n And the W tilde are at the beginning initialized with some given Gaussian distribution with a fixed variance.

*12:50*
So either we can see this layer as a simple linear layer or as a scaled linear layer. And the idea is that the W tilde here will be of order one and scaled for some reason to have stab to enforce stability of the propagation of the input and stability of the backprop so that's the meaning of this sigma So we consider so in this setup under some condition we can Prove that the forward path is bounded and the forward and the first step is bounded. So given that the inputs are independent, centered And with unit variance and finite fourth moment, that the backpropagated errors are centered finite non-zero variance and independent of x The weights IIID centered of so with some variance, then If we denote by y and y prime pre-activation before and after one SGD step on W tilde. That's the point: we don't train W directly, we train W tilde With some training learning rate eta under some condition on the scaling, then we have an equivalence between having a bounded forward pass and a bounded first a gradient first between this and some condition over the scalings sigma n and the initial the variance the initial the variance initialization of the w t so here we get a condition on the scaling layers to enforce bounded pre-activations and bounded first step And that's important because if we use the Glorot initialization scheme, which is very known and used everywhere the sigma is just one, there is no scaling, you scale by one, and it gives you A niche the sum of the sigma square is equal to n which tends to infinity as n tends to infinity So this condition fails, so we cannot have both of these bondness conditions.

*15:57*
In particular, we do not have a finite update So we can also use the uniform scaling uni. So we initialize with variance one, but we scale by one over square root of n Same initialization as Glorot, but the SGD is performed on W with a scaled learning rate, which depends on the number of inputs. It's called the NTK parameterization.

*16:38*
But what happened but in this setup we are authorized to use asymmetrical scaling In particular, let's say that we consider a sigma that does not depend on the number of inputs And we can prove that the conditions of the proposition, the preceding proposition, hold if and only if the sum of the sigma squared converges. For instance, we can take sigma k proportional to 1 over k, which is maybe the most obvious asymmetrical scaling. And we can also take one over square root of k log k, which is a very slowly slowly converging which led to a very slowly converging series, but that converges So that's the one we'll use in the next section.

*17:37*
But in any case And that's important to say for each k the part the variance of y the share of the variance of y Does not converge to zero as the number of neurons tends to infinity, which means that for one neuron as the number of the number of neurons tend to infinity, its its importance in the layer does not tend to zero Which is very different to what happens with the Glorot the sorry the NTK parameterization With the NTK parametrization, you end up with all the neurons vanishing. Here the neurons are not vanishing. They keep approximately the same magnitude.

*18:35*
Yes, and there are some we can make the computation for ReLU and for convolutions. So here are some experiments on a very small network, only three layers. And I make the size of the second one verb.

*18:54*
So on the x-axis you have the number of neurons in the hidden layer And you have a final accuracy on the y-axis. It's for now it's a linear on your network. nothing very special on the dotted lines you have the standard Glorot parametrization and as you see there is a regime for which it's working for instance the brown one 10 to the power minus three It's working for a small number of neurons per layer, but it decreases and it doesn't work for large neural networks.

*19:39*
Which is expected because we saw that as the number of neurons grows, the training becomes becomes becomes unstable. And as you see, it remains very stable for all the scaling, including the asymmetrical ones Yes, but it works for very small learning rates, but it's slower And here is the figure for if we add ReLU inside it, so of course you get better accuracy, it's on CIFAR. And again for the asymmetrical for the scaled layers even for asymmetrical ones you you get some curves that are very flat.

*20:39*
There is no number of neurons per layer for which it fails And it's worth noting that with ScaLa the working learning rate is close to one So by taking a look back Maybe you know the μP parameterization. So the idea the basic idea is quite close because the first idea of this paper, μP parametrization, was to perform one training step and see at which condition we get feature learning and non-exploding first steps. So here we have they propose a stable parameterization.

*21:41*
They show that the NTK parameterization has a lazy limit which means that there is no feature learning with the NTK parameterization. Which means that basically when you perform training there is the the features individually Do not change. They change overall, but they do not change individually.

*22:06*
And the asymmetrical scaling has been used by Caron and colleagues to prove to obtain some convergence guarantees on shallow network neural networks with feature learning because in they introduce a parameter interpolating between the symmetrical scaling and the NTK scaling And they obtain for some situations a global convergence of the network And in for situations in which you have asymmetrical scalings, which means that they prove convergence with feature learning, which is not very common in the literature. Yes, and the neurons with large scaling keep a non-negligible contribution as n tends to infinity. So here is a table summarizing the different setups.

*23:23*
So I want I already told you everything so I will skip it and go to the pruning So now let's use it for pruning. So I consider the k neuron of layer L. I consider its output weights so in layer L plus 1 and I will will apply L2 penalty on the train parameters W tilde So of course we add the penalties on all the layers on the on all the neurons and we we compute the the sum of a square for neuron k of the of its parameters And if we so here we have a penalization on the W tilde yes the wk the end we can convert it into some regularization over the w the initial weights the usual weights you use when using your networks And you see that there is a scaling here that appears here. And that scaling, sigma squared L plus 1 K That's some asymmetrical that's asymmetrical scaling, but it will become here an asymmetrical penalty over the neurons.

*25:10*
So M here will be the utility of your neuron K for the next layer. So the next layer is used because it's it's a scaling between layers. And one over the scaling squared can be seen as the plus the price of neuron K. So, if you have a décreasing séquence sigma k, then the first neurons are cheaper, and the more you go in the index K, the more expensive it will become Yes.

*25:58*
So in we can also say that the first neurons learn faster So they learn faster and they are cheaper. So we can interpret that situation as We if in the infinite width limit we have an infinite number of neurons and we just have to cut somewhere Because the first ones are assumed to be the cheaper ones and the most relevant ones. There are some tricks that are involved.

*26:33*
For instance, we may swap neurons since not all neurons are equal. If some neuron with IK becomes very important for in tab contribution, maybe we want to swap them with a neuron with a lower index. in order to reduce its price.

*26:59*
So we can exchange neurons by exchange a scaling So reducing the cost of important neurons. So yes, there are some theoretical results here. It's quite simple.

*27:22*
Yes, so Like I said, a neuron with high index may become useful, but it remains heavily penalized. Optimization may get stuck, so we reorder it So we there is a small illustration there. So let's assume for instance here that the magnitude of this fourth neuron here becomes large.

*27:50*
That means that it becomes important. Larger than the preceding ones, see the sigma k here. So we invert it, we invert invert them And for instance, if the magnitude time divided by the scaling squared goes below a given threshold we prune that.

*28:17*
We prune this one. And we perform a look here So we are we order the neurons. We prune the neurons since the magnitude goes below a given threshold and we recompute also the scaling in order that it sums to a constant the same constant And we fine-tune and we continue.

*28:56*
Here are some results. What I wanted to highlight here it's maybe the number of parameters that but yes Yes, I I'm a bit So here we are able to reduce substantially on some network the number of parameters. And it's not necessarily the case, at least not that much with batch norm lasso, as as spoke about earlier and in some cases we can even go beyond the band the baseline for in terms of that can be explained by generalization The generalization induced by the penalty.

*30:02*
But yes, it's only 20-20 setups and baselines, so I will not focus on it. I will more focus on the stability of the final architecture. So here we trained a small fully connected network With varying starting number of neurons here, which is indicated by the gray bars, and the pruning, and after pruning here.

*30:38*
So if we use a uniform scaling here, we reduce the number of neurons but it's not very consistent. And as soon as we use we use an asymmetrical scaling, we get a very always the same architecture at the end, whatever the number of neurons per line And we have the same kind of stability problems with batch norm lasso. And across runs, it's it looks very nice also.

*31:15*
So it's quite stable with the uniform scaling, despite we don't obtain the same results at the end. But as soon as we use an asymmetrical scaling, it's very consistent and the consistency is not achieved for instance for batch norm lasso so I think I should go quickly. So In terms of use of asymmetrical scaling, there is the work of Caron on feature learning and convergence of neural networks.

*31:55*
There yeah there is a related work of students of Caron about Using it's a variational inference paper on panural variances that are random and asymmetrical And more recently there is a paper accepted by ICLR that use the same idea of ordering neurons with a decreasing function. So there are some open questions, how to choose the sequence sigma, how to combine the μP parametrization with our theory. Yes, and yes, a question about using that kind of idea for growing.

*32:45*
If we have a fixed sequence sigma k, do we can perform growing from a small n and hope to obtain the same N as if we started from a large one and proved. So yes, to summarize the main idea is to use the fixed scaling layers with properties on the scalings. With the it gives us a learning rate that is approximate an optimal learning rate that is of order one, whatever the width.

*33:27*
We obtain no vanishing neurons as the size of the layers tends to infinity and we are in a future feature learning setup which is interesting from a training perspective And the idea of ScaLP, ScaLP is to add a price for each neuron and perform a learning. Thank you Thank you so much.

**Sylvain Chevallier**
*34:03*
So I think we have some time for questions. Do you have one, please? Do you have an opinion of if you can read I mean technically you

**Pierre Wolinski**
*34:25*
Honestly I don't know. Maybe a way to The idea of the line I added on growing was to what if we use the same idea of using asymmetrical scalings but for growing and not pulling. But I did not test it. No, that's that that's the point.

**Participant**
*35:05*
Because I forgot weight when we need this information like the greatness divided by I fly by the scaling So it may need more time to come back. Really tap is a place fracking.

**Pierre Wolinski**
*35:26*
Yeah yes yes that was there was a one line about that that effect it's true and so Actually, even for VGG nineteen, which is a very large quite large neural network for two thousand and 20 it worked. So we managed to train it fully on CIFAR-10. Maybe and that's the one of the main difficulties and that I encounter encountered on that kind of work is that When you want to perform training and pruning at the same time, there is a major an essence an essential difficulty that is There there are if some parameters are being pruned, then usually you they are less trained. It's like I would say it's very difficult to do both at the same time. If you suppress a parameter, for instance there are some random methods do doing it the less it's used the less it's trained and the more it will be pruned And there is you you and actually you can be stuck in a local minimum by this process. And yeah

**Participant**
*37:04*
Obviously, scalable.

**Pierre Wolinski**
*37:08*
No, I think I don't remember exactly when I started pruning during training I assume first there was full tuning and then pruning, but I don't remember very well

**Sylvain Chevallier**
*37:30*
Thank you. Is there also question? Maybe the last one.

*37:39*
I was wondering you you were speaking about μP and is it possible now there are newer optimizers like Scion? different different way to optimize and did you look at the way of choosing the learning rate maybe with more precision for each kind of neuron so you could adapt dynamically. It's kind of related with the previous question.

*38:11*
Could could that help to have like independent learning rates?

**Pierre Wolinski**
*38:17*
Yes, in fact even with Adam you should get better learning rates. I think. But I I I did not do that analysis on other optimizers. The goal was to make the SGD work. case but yes it it will it will change change something yes

**Sylvain Chevallier**
*38:43*
okay Okay. Is there any other question? If no, we could do thank the speaker again.

