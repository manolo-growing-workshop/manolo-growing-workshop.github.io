**Sylvain Chevallier**
*00:00*
We could welcome our next speaker, Verbockhaven on the expressivity bottleneck and neural architecture search. So many

**Manon Verbockhaven**
*00:10*
questions. Thank you. So hello everyone, thank you for having me there.

*00:15*
I will present the work I did during my PhD under the directions of Sylvain Chevallier and Guillaume Charpiat So now this work I've been joining during my PhD with with Tela, Théo, Stéphane and François and I know that now the subject is continue with a lot of more people I'm not part of it anymore. So in particular, I will present the expressivity bottleneck metric and how you can use this metric in the context of Neural Architecture Search. This presentation is more or less two years old so it may be really not up to date but the main idea remains So first in neural architecture search you have a task that you want to solve with the neural network and what you can observe is that if you neural network is mainly defined by its architecture.

*01:06*
If you take multiple architectures and then you train them to solve the task T and then you evaluate their performance at the end of training you will see that depending on the architecture you have chosen you will achieve different accuracy. And so in neural architecture search, you're really wondering about what type of architecture you should have chosen to then to solve this task. So the presentation will be separated into three parts.

*01:32*
First I will just present the domain and what are the different philosophies to solve this very large and open Then I will present the expressivity bottleneck metric that is a metric I have used in the neural architecture to solve this problematic. And then I will show some strategy examples using that so in neural architecture search I will go across the definitions then I will present the one-shot techniques which are the techniques that are of interest in this presentation session and then I will present say a few words about some expressivity metric that you can might have heard of Okay, so neural architecture search, you have a task C and you have a corresponding dataset X, and you are given a set of architectures A, and the objective is to meet minimize a loss on the set of architecture and on the parameters of the specific architecture. And actually you can see that this problem is very complex to solve in particular because the architecture space is a space of graph, so it is discrete and it is a space on which you cannot really perform gradient descent.

*02:47*
So what people have done for a very long time is to separate this problem into a bilevel optimization procedure where they would search for the best architecture given that the parametrization is the one that minimizes the loss for the specific architecture So this way of separating the problem into two optimization problems have really shaped this method in how they have been looking for the architecture. And in particular, those methods really initialize a certain architecture in the architecture space, then they minimize the loss, they find the best parameters data, they evaluate the performance they okay given the information I have now I will move to this other architecture and then they redo this process And this way of searching for the architecture is kind of costly because at each time you have to retrain the architecture and especially when the time Is complex. The size of architecture you are dealing with is pretty huge.

*03:47*
So this is the bottleneck of of those methodologies. And you have another category of techniques which are more recent, I would say say less than 10 years ago and those methods really try to come back to the first formulation that is they try to optimize the architecture and the parameters on the at the same time and to avoid this retraining at each time you move in the architecture space and those methods are called the one-shot technique And it's they have to be compared with the other one, which are the probabilistic techniques. And then just to to make a scheme with a little comparison, it's like when you move it this take, it's like you have another dimension and the parameters and both of them at each step.

*04:36*
And they are called one shot because during the whole search you only have one network to train. So you you achieve the goal in one shot. So a few examples of one-shot technique.

*04:50*
So you have the technique that goes from a big network to small ones They are called the super networks. Usually so it's simple to understand. They start with a huge architecture, then train and then remove either progressively or at the end of training the connection that seems to be useless.

*05:08*
For example, pruning methods can be in some way some neural architecture architects. You have another kind of methodology or methodology. which are gradient based and that regroups all the methods that use the backproducts of a gradient descent or a first order approximation to move into the space of architecture So those methods are not exclusive one another.

*05:37*
And just to give two examples of methods that are gradient-based. You have the GradMax method so those two methods start with an architecture with a fixed number of layers but at fixed layer the number of neurons is a very small and then they will progressively add some neurons and for example in GradMax they add the neurons and they decide the input like an output While in Firefly they take one neuron, they duplicate it, they add some noise, they initiate some noise in that new neuron and then they train those new neurons Okay. So to finish this introduction part, you have to know that both methodology one-shot and techniques they usually use some metrics to guide the the search into the the space of architecture And so those those matrix should actually tell them so they they those metrics should provide some information about what the type of performance you should achieve when moving into that direction.

*06:48*
And most of the time the sexplicity does the do those metrics do not come from a classic machine learning think about this dimension or other mark and because those metrics are really fast to use to compute and in particular they are not specific to the task not all specific to the task you are currently solving so this leads to the second part of the presentation So I will in this part present the expressivity bottleneck metric that is a metric we have used to in the context of neural architecture I will first present some intuition and the definition and then I will define a way to use this metric to initialize new neurons or new part of the architecture. But there are plenty of other methods based on this. So just go back to some notations.

*07:45*
So the main problematic is that we are trying to minimize this problem jointly so we are a part of the one-shot technique so we try to to avoid this retraining of the parameters of the network at each time we move the architecture space so we join optimize the architecture and projection. And we want to use some kind of an expressivity expressivity metric that is easy to compute and that provides guidance in the space of our structure And I will explain also we we hope to construct a metric that provides guidance without redundancy, which means that we want to ensure that the new part of the the architecture we initialize not the same thing as the part that are currently in the network so in addition we have the data sets we have the neural network here i will will not represent it by the architecture but by by by each output function and I will define the loss on the quantum space and so we minimize on the f that is representing some kind of dark to place any parent tradition so to construct the metric we will take inspiration from a classic optimization so usually when you have a function L you have some space u you compute gradient descent where the abd directions you you use is the gradient of l at point u and where the gradient operator is just the operator that satisfy this linear property here. So you you identify it with the scalar product.

*09:23*
So usually when you do usual training, you take the loss defined on the parameter space and you take the usual usual scalar product you can take another one and what you do is you perform a data in this parameter space so this optimization procedure does not allow you to go from one architecture to another you you are really stuck in one parametrisation So the idea is to, as said in the previous presentation, to consider the functional space and its associated scalar product And in this case you can also construct the gradient of this function according. And this is just the operator that verified this linear equality and we will construct the metric using this object that i will call V-nabla or it was called the desire object But usually you cannot compared with the descent you cannot follow this direction especially because this direction is a function it's a functional direction and you are stuck to the parametration you have chosen so you cannot You cannot always go into that direction. So what does it mean?

*10:54*
Suppose that you have all the functions in your blank space and you have chosen a specific architecture, which is here And here in the pink, you can represent all the functions you can have have access to when choosing different parametrization of this architecture And you you initialize your parameter on your network and you are this point And then at this point you can just define the tangent space, which are all the which is which is an approximation of the function you can have access to when moving from theta to theta plus delta theta And in this space, you can represent this V-nabla. This is a direction that points outside of the manifold because it is not a direction you can always do with your current architecture but you can still project these directions on the tangent space and we recall the expressivity bottleneck the the this this difference between the projections and this V-nabla Ok. Une cole d'expressivité de notre phi.

*12:27*
Et ici V est belongé to the tangent space, so c'est tous les fonctionnalités que vous pouvez faire quand vous êtes dans le tangent. Oh explicit obey like expressivity bottleneck. Explicity Now that we have constructed the metric, I will present how you can construct this metric to jointly optimize the architecture and its parametri.

*13:03*
And I will present it in the context of a feedforward network, MLP, but it also applies to all the kinds of network that has DAG DAG structures No, For DAGs is not really the same. No, For DAGs is not the same procedure. The procedure I will present here applies for all the networks that presents a feedforward.

*13:26*
The composition of layer. So here we have our network fita. Fceta.

*13:35*
The parameters here we and so we concatenate x with one we apply the matrix w then we apply the non-linearity we reapply one and we'll see Okay. And as we have defined the expressivity bottleneck for the output function of your net I will also define the expressivity bottleneck at layer L, like this. And that is also so it is based on the direction that is the derivative of the loss not according to the output function but proactivity al and you can also construct these possibilities with the right notation the same and this is the tangent space of function al So AL, if you look back, AL is the preactivity function.

*14:47*
Doesn't it Changements if you take the post-activity. A sigma b. Okay And we will now perform the raisoning at layer L. So given layer L, we have the expressivity bottleneck at layer. that we are trying to solve so actually you are minimizing when you're solving the idea between the desired rate and what is what are the type of functional distress you can achieve when moving all the parameters of a network.

*15:23*
This is a pretty it's solvable but pretty complex task because it is dependent on all the parameters you have before activation L. So in my thesis I just decided to solve this expressivity bottleneck by minimising over the parameters that are just before the function al and to modify the architecture I just considered adding neurons at layer just before al and to the expressivity bottleneck by minimizing over the input weights and output weights of that nodes. So very similar to the previous presentation And those two computations, so by minimising both the expressivity objects in those two settings, I will obtain the best parameters move at layer L and here the best neurons to add. So here just the difference is that I don't have V-nabla here.

*16:20*
I have Vperp and Vperp is just V-nabla minus the tangent displacement that I have achieved with the best parameters that I computed just before. So in some sense I'm just making sure that the neurons I have had some functional displacement here but that are that is orthogonal to the the one I have already computed with the current parametrization yes okay So before going on the strategy, yes I have sometimes just look we can look at the the the the formula for those those computes so the best parameter actually you can see that it you write as the linear the The solution of linear regression on V Nabla over B minus one. So here I omitted the L when B minus one is this.

*17:23*
And those new neurons if you multiply them one another, then it also corresponds to the linear regressions of V-perp on B minus two and it is logic because the the finding the parameters at linear Your L takes information in B minus 1. Well, when you add neurons, those neurons take information in B minus 2. Some other comments you can see is that with this kind of neuron adding, the best number of neurons you can add is a K-star where k-star is the rank of the computer of those.

*18:05*
And as you can see, because the product of the new neurons corresponds to the the radius of the solution of a linear regression this matrix is of rank k star and so if you take you can for example take for omega and a the SVD of this matrix so you won't obtain more than k equal known and then if you take the the The summary notation which are we take S. And N So N is the number of sample. If you take those notations which are just the the covariance matrix of B2 and B2 is a d pairp Then you can also rewrite the solution for the best neurons and you can try to solve the expressivity bottleneck by imposing a rank over the product of those metrics which will impose on the number of neurons you you like to add it is just saying that you you don't want to solve the expressivity bottleneck only you want to solve the expressivity bottleneck with a limited budget and you will see that you can also obtain a solution that looks this way where approximately is the SVD approximations of this matrix and you can show that by adding those neurons so if you decide to add k neurons according to this type of initializations then the expressive The expressivity bottleneck will be decreased by lambda square where lambda square is the eigenvalue of this metric. So given a layer, you can see what are the spectrum of this matrix.

*20:11*
And if you see that the first one are very high and the others are very low, you can decide only what the first one and not the last one okay maybe before going to the last part we have Or maybe you missed something in the notation It's okay. Okay. So then in this last part, I will just try to argue that even if the expressivity bottleneck can give you some arguments about the number you can add on a specific layer, it is not sufficient maybe to add neurons when comparing layer one another, at least using this this metric as it is and that you might be need to construct as to move to move away from the first order approximations then I will present it with a very small experiment So to construct to move away from this first order approximation I need to present the amplitude factor.

*21:25*
The amplitude factor is just a real a positive real that will multiply the new numeral neurons you have so neurons is represented by an input wex and output wex. And then you use an output just multiply the neuron with gamma And when you look at the function that is induced by a neural adding, you will see that so alpha is multiplying b b minus Then you go across the non-linearity and then you remultiply by omega. And if the omega and alpha have been computed well, and it means if you take a large gamma then the first order approximation is not true anymore and then you the c the the non linearity will will count in the neuron you have you add.

*22:24*
And with this amplitude factor, I can define the best amplitude factor, which is just the one that decreases the the loss the most. So considering I have this I have computed those neurons And then I add them with the factor gamma. Then I increase.

*22:41*
I know that when I will take a gamma small, this would decrease, but I don't know how much, so I decrease as much as I can And then I stop when the loss is moving up again. And then I will compare just three strategies so the The first threat so I will consider a feed forward network with a two layer. And I will compare three types of strategies.

*23:13*
So the first one with I will just add the neuron when t equal one to layer one, then t equal two to layer two and then it will alternate between the layers with the time. The second strategy is for each layer it compute one neurons to add It compares the eigenvalue of the first layer and the second the first value of the second layer and it will add the neurons where the eigenvalue is the largest. And then the last so this strategy is a first order approximation setting because it only relies on the expressivity bottleneck metric that is only relying on the functional guardian so it's still a first order method and then in the last technique I will compute compute the neurons the best neurons for both layer.

*24:10*
I will compute the best amplitude factor for all of them. I will evaluate how much it has decreased the loss using this initialization and I will add a neuron where this decrease has been the largest And so the results have been summarized here. So just first the accuracy here with the time step so the naive is just the method that alternates between the first and the second layer and it is in the middle like this.

*24:49*
The method that is only taking precision according to the eigenvalue is the the slowest while the method that is comparing the deep is of So using the factor and going a much faster in terms of steps. And you can see that this order is also the one you can have in this Pareto front. So here the Pareto front is just the accuracy according to the number of parameters.

*25:19*
And you can see that taking a decision sur the amplitude factor provides a better trade-off And you can see also from this figure. So here I just plot the number of parameters according to to the step so the the the method that is the naive is the one that alternates between the layers and you can see that the the actually the one that is deciding on the amplitude factor is also more or less alterning between the two layers while the method that only confers the eigenvalue In fact, okay, I made this experience to make sure that it looked like this. I take an X which was of size 50 while the output was of size 10 So I'm pretty sure that because the curve is going increase faster for this method, I know that it had neurons at the first layer first So this neuron just adding first mostly the neurons at the first layer and then start adding at the second layer So just a little summary.

*26:40*
Little summary. So I've presented the expressivity bottleneck That is a metric that can be used in some way to initialize new architecture, part of the architecture, but also modify your your current architecture. So you can construct one-shot technique with this metric.

*27:03*
It mainly rely on first on first of all first order information because okay you can use this metric to select how much neuron you can add for a specific But if you want to go to to decide across the layer where to have neurons you might either to use modification of this metric or you can use second order formation by using the chapter and now i just want to mention that this work is continue and the TAU team at a growing team especially you have an open source implementation that is Implementing growing neural architecture but for not only for this method but different ones that resemble to this for any diagonal course you have papers on a strategy for diagonal using this matrix strategy that use the angle on this matrix and you have Application of this matrix for electroencephalography. No, that's all right.

**Sylvain Chevallier**
*28:26*
Thank you so much. So we'll have a little bit of addition after your talk about

**Manon Verbockhaven**
*28:37*
Okay, yeah, yeah,

**Sylvain Chevallier**
*28:39*
so Guillaume we will present the Oh, could you stay there? Because there will be a common question for both of you just after. Yes, this one yes and you could the question this was

**Guillaume Charpiat**
*29:06*
Okay, so I'm going to present what we did the what we have done in the team after Manon. So Manon was the first busy basis on that we think in our team And so just to to summarize quickly, so Manon has talked about like first-order approximations of the the bottleneck and it was implemented for fully connected layers and convolutional layers. Okay.

*29:32*
So now we have some extensions to present and the first extension that we used was to expand the team actually. So that the number of people that was involved that were involved in within the team total, like including like permanent members, postdocs, PhD students and quantity of master of in project So thanks to all of them. So we have done a few we have continued a bit on that track and so first the kind of extensions we've we've done like speaking of layers or like type of layers or blocks So in plus of so I was saying fully connected layers and convolutional layers, we have worked on ResNet blocks and we've started to work also on self-attention layers Also, we have worked on not just adding neurons to backbone that is already existing, but adding new layers to the to the graph.

*30:34*
So this I'm going to detail a bit more in the next slide. Right now I'm gonna pay. And also we've been extended extending to other types of machine learning frameworks.

*30:45*
That is, for example, if you do LoRA fine-tuning on on or if you perform distillation or if you look at a continuous refresponing okay so there will be there are posters on the If you want to know more now, I'm going to focus a bit on growing the architecture itself, which is basically the last page So here so now we have an architecture. We like to add some neurons sometimes. Okay, we have to layers So we have to see that layers it's there's something that is a bit more complex.

*31:28*
When you add a layer, you have to choose to which layer it's connected as input and to which layer it's connected in the input output sorry so basically the number of locations you can have to add a new layer potentially is quadratic in the number of layers you already have so now we start having some combinatorics issue Okay. Also, when you add a new layer on top of like in parallel of a layer that already exists, you can't anymore rely on just linear approximations because anything linear you could do that supplementary layer you could you can already do it in the direct linear layer that already exists there. Okay?

*32:09*
So we have new types of optimization problems So regarding the combinatorics, what we did to to to decrease the the space to explore was first to like for image based tasks was to structure the network into a series of different resolutions And say that when you want to add a new layer, it would be between two layers of that resolution already. If you'd like more information to pass from a resolution to another one, well you could just go through the arrows that are meant for. Okay, so this way we reduce by a lot the number of places to look at.

*32:56*
Also, instead of looking at all possible places ever, we have some criteria and some heuristics to to decrease that space and to to explore just some part of that and also we have a heuristic based on on the pit and bastic suites a bit like in the the first paper that that you presented it's a bit the same kind of of criteria So the results on the unseen data challenge organized by University of Edinburgh So here so it's a set what is that strange? It's a set of data sets with classification tasks and here what we show is aggregated results on these different classifications You have the test actually here and you have the runtime to find and train the architecture, the point num And also the size of the dots is the size of the final model. So basically the flops you need to run it.

*34:04*
So what you would like to have is something that is fast to get that is that has high accuracy and that is small in size also so here you have standard models that are just trained on on those tasks Here you have neural search that is costing costing a lot, right? Even if it's and what we do basically is like a new point in the Pareto front a bit So you have to see that this is log scale, okay, the time to actually identify the private architecture and training So an example of architecture found on one of the tasks. So remember that was this series of resolutions here.

*34:55*
And these are the four different networks that we find in the spotbox here. Just to show that okay, there's no obvious barrier to set on the the architecture CP4. I will skip that questions of time.

*35:15*
I would like to have a word on group So of a perspective we have developed in the team. That was the first one based on geometry. So where the criterion to decide when to grow or not was based on the angle between what the bar procession asks us to do so the functional gradient and what we can do right now with the current parameters.

*35:43*
So it was based on that angle here which is like saying like if the angle starts being too high then it means like you're starting like to deviate too much from the functional gradient distance. So if you want to know more ask Stéphane about that. A second approach was was to try to quantify the contribution of the contribution of one particular layer to the gradient.

*36:15*
And this has been tested on growing resnets or VGG-like architectures And you have this this figure here where you have the test accuracy and FLOPs image, and what you see is all the red dots are all possible architectures ever a backbone of architecture and what we reach here is a Pareto front with that technique It's not exactly the same criterion as the expert this time you ask Alex Well did you move? Okay, Alex. Alex, Yuna and Ying.

*37:00*
And the last one is about like when you you want to know like how many neurons to add actually in any of the subtasks that we have for for growth here one of the important objects when we linear linearize the task is the covariance between the activity the input activity of a layer and the desired change of activity in the next layer. Basically you're trying to find the right information that you have available to solve what the backproporation And so this is this object here that is of of importance, but this is a noisy covariance in the sense that it's a covariance that you estimate only with a fight and finite number of samples And to the opposite of the case where you have like the full guardian descent to update your parameters and you can run epochs and epochs and you have time train here when you take a decision it's like okay I want to compute a criterion based on that right now so how many actually points how many mini batches how many samples can I afford to to apply the network on them to compute to estimate this quantity here okay the more met the more samples the more reliable it's going to be or otherwise like how do you know like which rank to select in that covariance okay so one of the approaches was developed so this time but we have to ask Ferdinand Ferdinand the that the procedure was based on the Bayesian information criterion. There's a poster on that.

*38:42*
So now this is my last one slide if I like to spend a bit of time on that. So as you saw in the definition of the workshop That was an emphasis on the optimizes that we have when we grow a neural architecture. So here I've listed three types of problems that that we see often.

*39:09*
So one is related to blood decision, so that's exactly what I was So imagine you have a distribution of inputs here, and now you estimate some object like covariance and so on based on the few bugs, so many so few that you actually can't see that they are probably different others this extension here so that's the question is how do we do that okay we have a question of complexity computational complexity here to take decisions that are important to for the of the blocks. There are other types of questions related to the optimized like learning rates like I have some neural network that to which I'm adding some new neurons okay fine but these new neurons some way that are not necessarily of comparable to the other ones in the sense that maybe they're not of the same amplitude, magnitude, maybe also they don't need should be trained at the same speeds. Maybe this part of the network is more or less converged even if not.

*40:08*
Well this one needs to to be updated a lot. So maybe we don't need the same we should have different learning rates otherwise So let's we have so and the last one it's a philosophical question so it has but you are not sure about the explanation of key That we are growing the space, the search space, a bit and a bit and a bit by adding new parameters. We could think that by optimizing too much one in one of the spaces we could go to some particular space where from which later when we grow the space we get stuck within a local minimum possibly okay it depends on the landscape of as we But actually the question is this pretty approach of growing the architecture step by step like this like this Is it guaranteed to find a good solution in the end?

*41:29*
Is it if there's no guarantee, is in practice is it good or not? the question we overfit the shape of the space kind of defined by the parameters we have right now should we avoid that Then so maybe I wouldn't skip, I will just present here. So we have a very nice library that has been developed by everyone and related to that so this is for the pod there's a growing wiki where we have literal so basically a literature review about growing networks.

*42:04*
So you're free to join if you want to add more articles and comment and so on. And on that GitHub US there's also a page to watch your network go. So actually for the ones interested I can run it online.

**Sylvain Chevallier**
*42:21*
Thank you very much, and I think we have time for few questions before the break. So question please do that

**Rupert Mitchell**
*42:34*
is the local optimum with sub manifold thing like how slides back. Are you referring to local optimum and training loss or validation loss? Like I could imagine a case where you say you can't improve the training loss further and I could also imagine a case where you you are saying ah I found a way to grow to get like effectively zero training loss but in fact this does worse on the validation objective than if I had played trained by larger manifold that dynamics zero and training loss

**Guillaume Charpiat**
*42:55*
So you mean getting overfit and

**Rupert Mitchell**
*42:57*
Yeah whether whether you whether you're worried about like missing out on double on like D double descent effects or whether you're actually worried about being in like a in like a low training loss can't escape. Like are you worried about not getting training loss down to zero or you worried about

**Guillaume Charpiat**
*43:08*
it's kind of more in the sense that what we see that if we build architecture And we train at the same time, we get some extra AC. And in quite number of experiments, if we retrain that architecture that we find from scratch, we get like 1% more

**Rupert Mitchell**
*43:21*
on the train.

**Guillaume Charpiat**
*43:23*
On everything.

**Rupert Mitchell**
*43:24*
Sorry? Okay. And

**Guillaume Charpiat**
*43:30*
overfit actually is a question here we have the capacity potentially to repeat everything we want because we are adding parameters and parameters. That's a question I wanted to ask you but we have out of time. Do you actually maybe it's a question discussion we're gonna have after that It's like I'm we just can open it up.

**Pierre Wolinski**
*43:52*
One question for Manon? How do you choose the optimal amplitude?

**Manon Verbockhaven**
*44:02*
As the one that yeah as the one that decreases the loss I'm not caring about the overfit here so I have a dataset I do full-batch training and so at each step like this so I start with and you can call it two. Then I increase until my loss starts to grow again. And then it's in the

**Pierre Wolinski**
*44:34*
So that's a line search. Okay. Okay.

